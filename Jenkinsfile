// Declarative CI/CD pipeline for the React task tracker.
// Runs on Jenkins installed on the Ubuntu host, which has Docker available.
//
// Jenkins credentials used (Manage Jenkins > Credentials):
//   github-creds    - GitHub username + personal access token (used by the job's SCM checkout)
//   dockerhub-creds - Docker Hub username + access token (used to push the image)

pipeline {
    agent any

    environment {
        IMAGE_NAME     = '24sp033cs/react-cicd-app'
        IMAGE_TAG      = "${env.BUILD_NUMBER}"
        CONTAINER_NAME = 'react-cicd-app'
        APP_PORT       = '3000'
    }

    options {
        skipDefaultCheckout()
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    // Check GitHub for new commits every 2 minutes (works without a public URL).
    // If a GitHub webhook is configured, it triggers the build immediately instead.
    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Install & Test') {
            // Run the tests inside a Node container, so Node does not need to be installed on the host
            agent {
                docker {
                    image 'node:22-alpine'
                    reuseNode true
                }
            }
            environment {
                npm_config_cache = "${WORKSPACE}/.npm-cache"
            }
            steps {
                sh 'node --version && npm --version'
                sh 'npm ci'
                // Quality gate: any failing test makes this step (and the whole build) fail
                sh 'npm test'
            }
            post {
                always {
                    // Publish the Vitest JUnit report to Jenkins (Tests tab + trend graph)
                    junit allowEmptyResults: false, testResults: 'reports/junit.xml'
                }
            }
        }

        stage('Build Image') {
            steps {
                script {
                    appImage = docker.build("${IMAGE_NAME}:${IMAGE_TAG}")
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-creds') {
                        appImage.push()
                        appImage.push('latest')
                    }
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f "$CONTAINER_NAME" 2>/dev/null || true
                    docker run -d \
                        --name "$CONTAINER_NAME" \
                        --restart unless-stopped \
                        -p "$APP_PORT":80 \
                        "$IMAGE_NAME:$IMAGE_TAG"

                    # Smoke test: wait for the new container to answer
                    for i in $(seq 1 10); do
                        if curl -fsS "http://localhost:$APP_PORT" > /dev/null; then
                            echo "Deployed $IMAGE_NAME:$IMAGE_TAG on port $APP_PORT"
                            exit 0
                        fi
                        sleep 2
                    done
                    echo "Container did not respond on port $APP_PORT"
                    docker logs "$CONTAINER_NAME"
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo "SUCCESS: build #${env.BUILD_NUMBER} is live at http://localhost:${APP_PORT}"
        }
        failure {
            echo 'FAILED: check the stage logs above. Nothing was deployed if the tests failed.'
        }
        always {
            sh 'docker image prune -f || true'
        }
    }
}
