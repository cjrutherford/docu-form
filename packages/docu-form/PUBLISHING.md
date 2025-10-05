# Publishing Guide for @dynamicform/docu-form

## Prerequisites

1. **NPM Account**: Make sure you have an npm account and are logged in
   ```bash
   npm login
   ```

2. **Build the Package**: Ensure the package builds successfully
   ```bash
   cd packages/docu-form
   pnpm build
   ```

## Publishing Steps

### 1. Version Management

Update version before publishing:
```bash
# For patch version (0.1.0 → 0.1.1)
npm version patch

# For minor version (0.1.0 → 0.2.0) 
npm version minor

# For major version (0.1.0 → 1.0.0)
npm version major
```

### 2. Test Package Locally

Before publishing, test the package:
```bash
# Create a tarball
npm pack

# Test in another project
npm install /path/to/dynamicform-docu-form-0.1.0.tgz
```

### 3. Publish to NPM

For scoped packages (first time):
```bash
npm publish --access public
```

For subsequent publishes:
```bash
npm publish
```

### 4. Automated Publishing (Optional)

Add to your CI/CD pipeline. Example GitHub Action:

```yaml
name: Publish Package
on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: pnpm install
      - run: pnpm --filter @dynamicform/docu-form build
      - run: pnpm --filter @dynamicform/docu-form publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## Package Structure

The published package includes:
- `dist/docu-form.es.js` - ESM bundle
- `dist/docu-form.umd.js` - UMD bundle  
- `dist/index.d.ts` - Main TypeScript declarations
- `dist/components/*.d.ts` - Component-specific declarations
- `dist/types/index.d.ts` - Type definitions
- `README.md` - Documentation
- `package.json` - Package metadata

## Usage After Publishing

Once published, users can install with:

```bash
npm install @dynamicform/docu-form
# or
yarn add @dynamicform/docu-form
# or  
pnpm add @dynamicform/docu-form
```

And import in their projects:

```tsx
import { GenericEditor } from '@dynamicform/docu-form';
import type { GenericEditorProps } from '@dynamicform/docu-form';
```

## Troubleshooting

### Common Issues

1. **"Package not found"**: Make sure you're publishing with `--access public` for scoped packages
2. **Build errors**: Ensure all TypeScript errors are resolved before publishing  
3. **Missing types**: Verify that `dist/index.d.ts` exists after build
4. **Import errors**: Check that all exports in `src/index.ts` are valid

### Verify Package Contents

Before publishing, verify what will be included:
```bash
npm pack --dry-run
```