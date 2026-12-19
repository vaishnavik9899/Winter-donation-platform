# Winter-donation-platform

Smart blanket run management system for collecting and distributing winter blankets.

- **Live Demo:** https://vaishnavik9899.github.io/Winter-donation-platform/
- **Repository:** https://github.com/vaishnavik9899/Winter-donation-platform
- **AWS Status:** AWS Builder Center profile and student verification completed. Root AWS Console deployment was blocked by card/billing verification, so the working prototype is hosted on GitHub Pages.
- **Planned AWS Architecture:** Frontend hosting on AWS Amplify, donation records in Amazon DynamoDB, serverless API via AWS Lambda and Amazon API Gateway.
## AWS Integration (Open-Source)
This project integrates the open-source **AWS SDK for JavaScript v3** (`@aws-sdk/client-dynamodb` and `@aws-sdk/lib-dynamodb`) in `aws/donorService.js` to structure and persist donor pickup requests to Amazon DynamoDB. Live cloud hosting is currently paused due to AWS billing verification, so the interactive frontend is hosted on GitHub Pages.
