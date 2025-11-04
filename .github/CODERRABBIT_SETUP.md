# CodeRabbit Setup Guide

This repository is configured to use CodeRabbit for automated AI-powered code reviews.

## Setup Instructions

### 1. Install CodeRabbit GitHub App

1. Go to [CodeRabbit GitHub App](https://github.com/apps/coderabbitai)
2. Click "Configure" or "Install"
3. Select your repository (or all repositories)
4. Grant the necessary permissions:
   - Read access to pull requests
   - Write access to comments
   - Read access to repository contents

### 2. Configuration

The repository already has a `.coderabbit.yaml` configuration file in the root directory. This file configures:

- **Review Settings**: Automatically reviews PRs with thorough analysis
- **Focus Areas**: TypeScript, React, NestJS, API design, error handling
- **File Patterns**: Reviews `.ts`, `.tsx`, `.js`, `.jsx`, and `.json` files
- **Ignore Patterns**: Excludes `node_modules`, `dist`, test files, and build artifacts

### 3. Using CodeRabbit

Once installed, CodeRabbit will automatically:

- Review all pull requests
- Provide suggestions for:
  - Performance improvements
  - Security issues
  - Best practices
  - Code readability
  - Maintainability
  - Type safety
- Generate summaries of changes
- Answer questions via chat

### 4. Customization

You can customize the configuration by editing `.coderabbit.yaml` in the root directory. The configuration includes:

- Review depth settings
- Focus areas specific to your project
- File patterns to include/exclude
- Custom guidelines

### 5. Review a Pull Request

1. Create a new branch
2. Make your changes
3. Push and create a pull request
4. CodeRabbit will automatically review the PR and provide feedback

## Configuration File

The `.coderabbit.yaml` file is located at the root of the repository. It's configured for:

- **Frontend**: React + TypeScript + Vite
- **Backend**: NestJS + TypeScript

## Support

For more information about CodeRabbit, visit:
- [CodeRabbit Documentation](https://docs.coderabbit.ai)
- [CodeRabbit GitHub](https://github.com/CoderabbitAI)

