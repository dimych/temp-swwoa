npm init -y

npm i -D typescript

npx tsc --init

```json
{
  "compilerOptions": {
    "target": "ES2024",
    "module": "ES2022",
    "rootDir": "./src",
    "outDir": "./dist"
  }
}

```

```typescript
const users = {
    items: [
        {id: 1, name: 'John'},
        {id: 2, name: 'Dmitry'}
     ]
}
```
