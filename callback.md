###A callback is just a function passed to another function to be called later.
Node.js uses error-first callbacks by convention: (err, result).
Callbacks are the foundation, but Promises and async/await are now preferred for writing cleaner async code.
Understanding callbacks is still essential because many older libraries and Node.js core APIs use them directly.