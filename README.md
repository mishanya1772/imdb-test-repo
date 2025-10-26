# imdb-test-repo

Automated by Mykhailo Lepskyi

## Getting started

To make it easy for you to get started with the project, here's a basic info and list of recommended next steps.

### Folder structure <a id="structure"></a>

```
cpanel-test-project
├── fixtures
│   └── base.ts
├── pageObjects
│   └── home.page.ts
│   └── ...
├── tests
│   └── case-one.spec.ts
│   └── ...
├── package-lock.json
├── package.json
├── playwright.config.ts
├── README.md
├── tsconfig.json
```

## Dependencies

- NPM (v9+) and Node.js (v20+) are installed on your machine

## Set up locally

1. Clone the repository:

```
# Bash
git clone git@github.com:mishanya1772/imdb-test-repo.git
cd imdb-test-repo
```

2. Install dependencies:

```
# Bash
npm install
```

3. Install Playwright Browsers:

```
# Bash
npx playwright install
```

4. Use the following commands to execute the tests and linters:

```
# Bash, run prettier
npm run prettier

# Run linter
npm run lint

# Run tests
npm run test
```

### Useful links:

- [Get started with Paywright](https://playwright.dev/)

---
>>>>>>> 35b7003 (add initial tests)
