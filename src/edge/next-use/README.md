## Use middleware

Middlewares are executed in a stack, processing each middleware sequentially. Middleware functions can be
synchronous or asynchronous, allowing flexibility in handling requests.

```typescript
// middleware.ts
import { NextUse } from '@libs/vercel-edge-rt'

export async function middleware(request: Request, event: FetchEvent) {
  return new NextUse({ request, event })
    .use((req, res) => {
      req.cookies.set('req-c-1', '1')
      req.headers.set('req-h-1', '1')
    })
    .use(async (req, res, event) => {
      res.cookies.set('res-c-1', '2')
      res.headers.set('res-h-1', '2')

      event.waitUntil(fetch('/analytics'));
    })
    .run()
}

export const config = {}
```

## Rewrites

To rewrite a request, return `res.rewrite` from the middleware. The next middleware will receive the `updated` request with the
rewritten pathname.

```typescript
// middleware.ts
import { NextUse } from '@libs/vercel-edge-rt'
import join from 'url-join'

export async function middleware(request: Request, event: FetchEvent) {
  return new NextUse({ request, event })
    .use((req, res) => {
      const url = new URL(req.url)
      url.pathname = join('test', url.pathname)

      return res.rewrite(url)
    })
    .use((req, res) => {
      // Here, req.url's pathname starts with `test` due to the rewrite above
      console.log(req.parsedUrl.pathname)
    })
    .run()
}

export const config = {}
```

### SendRewrite
You can also send rewrite as a response (this will stop further middleware execution).

```typescript
// middleware.ts
import { NextUse } from '@libs/vercel-edge-rt'
import join from 'url-join'

export async function middleware(request: Request, event: FetchEvent) {
  return new NextUse({ request, event })
    .use((req, res) => {
      const url = new URL(req.url)
      url.pathname = join('test', url.pathname)

      return res.sendRewrite(url, { request, headers: res.headers })
    })
    .use((req, res) => {
      // This middleware won't be executed since the rewrite was returned as a response.
    })
    .run()
}

export const config = {}
```


## Redirects

Returning `res.redirect` will immediately stop further middleware execution and perform a redirect.

```typescript
// middleware.ts
import { NextUse, EdgeRequest, EdgeResponse } from '@libs/vercel-edge-rt'

export async function middleware(request: Request, event: FetchEvent) {
  return new NextUse({ request, event })
    .use((req: EdgeRequest, res: EdgeResponse) => {
      res.cookies.set('test', 'abc')

      return res.redirect('https://example.com', {
        headers: res.headers,
        status: 302
      })
    })
    .use((req, res) => {
      // This middleware won't be executed since the redirect was returned above
    })
    .run()
}

export const config = {}
```

## Response

You can respond from Middleware directly by returning a Response. Like a redirect, this prevents further middleware
execution.

```typescript
// middleware.ts
import { NextUse, EdgeRequest, EdgeResponse } from '@libs/vercel-edge-rt'

export async function middleware(request: Request, event: FetchEvent) {
  return new NextUse({ request, event })
    .use((req: EdgeRequest, res: EdgeResponse) => {
      return Response.json({ message: 'ok' })
    })
    .use((req, res) => {
      // This middleware won't be executed since the response was returned above
    })
    .run()
}

export const config = {}
```

## Sharing Data

To share data between multiple middlewares, you can add custom properties to the `request` or `response` objects. This enables storing various types of data,
including functions, for later use in the middleware chain.

```typescript
// middleware.ts
import { NextUse } from 'midnext'

export async function middleware(request: Request, event: FetchEvent) {
  return new NextUse({ request, event })
    .use((req, res) => {
      req.isBot = false
      req.printHello = () => console.log('hello')
    })
    .use(req => {
      console.log(req.isBot)
      req.printHello()
    })
    .run()
}

export const config = {}
```

Optionally, you can type the data field on request objects for TypeScript safety:
```typescript
declare global {
  namespace NextUse {
    interface EdgeRequest {
      isBot: boolean
      printHello: () => void
    }
  }
}

export {}
```

## API

The `NextUse` class provides a middleware management system similar to Express, allowing sequential execution of
middleware functions.

- The **middleware** receives `EdgeRequest` and `EdgeResponse` as arguments allowing you to modify both request and response.
  you can stop further middleware execution by returning a Response object from the middleware (`new Response()`, `Response.json()`, `res.redirect(url)`)
- Both `EdgeRequest` and `EdgeResponse` extend the standard Web Request and Response objects, meaning they support all
  their default properties and methods.

  Below, we list only the additional properties

### NextUse Properties

| Constructor                                                                | Description                                                                                                                      |
|----------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------|
| new NextUse({ request: Request, response?: Response, event?: FetchEvent }) | Initializes a new instance of `NextUse`, wrapping the incoming request in an `EdgeRequest` and setting an initial `EdgeResponse` |

| Method                 | Description                                                                                                               |
|------------------------|---------------------------------------------------------------------------------------------------------------------------|
| use(input: Middleware) | Adds a middleware function to the execution stack. The middleware receives `EdgeRequest` and `EdgeResponse` as arguments. |
| run()                  | Executes the middleware stack in sequence, handling redirects, rewrites, and response finalization.                       |

### EdgeRequest Properties

| Property  | Description                                                                                                |
|-----------|------------------------------------------------------------------------------------------------------------|
| cookies   | Manages request cookies using [@edge-runtime/cookies](https://www.npmjs.com/package/@edge-runtime/cookies) |
| parsedUrl | Provides the parsed URL object of the request.                                                             |
| data      | Stores shared data across middleware functions. Can hold any type, including functions.                    |

### EdgeResponse Properties

| Property | Description                                                                                                 |
|----------|-------------------------------------------------------------------------------------------------------------|
| cookies  | Manages response cookies using [@edge-runtime/cookies](https://www.npmjs.com/package/@edge-runtime/cookies) |
| rewrite  | Rewrites the request URL and `continues` middleware execution with the updated request.                     |
| redirect | Redirects to a new URL and halts further middleware execution.                                              |
