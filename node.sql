-- Important Status codes
-- 200: OK
-- =====2.xx: Success=====
-- 201: Created
-- 204: No Content
-- 400: Bad Request

-- =====3.xx: Redirection=====
-- 301: Moved Permanently
-- 302: Found
-- 303: See Other
-- 304: Not Modified
-- 307: Temporary Redirect
-- 308: Permanent Redirect

-- =====4.xx: Client Error=====
-- 401: Unauthorized
-- 403: Forbidden
-- 404: Not Found

-- =====5.xx: Server Error=====
-- 500: Internal Server Error
-- 501: Not Implemented
-- 502: Bad Gateway
-- 503: Service Unavailable
-- 504: Gateway Timeout

-- ==============> Sending data to the server ==============>
-- This is a stream data
-- req.on('data', (chunck)=> {
--     body.push(chunck);
-- }).on('end', ()=> {
--     body = Buffer.concat(body).toString();
--     console.log('======> Body data', body);
-- })

-- =========>Restful API Standards: GET, POST, PUT, DELETE
-- GET /todos  =>  Get todos
-- GET /todos/1  => Get todo with id of 1
-- POST /todos  => Add a todo
-- PUT/PATCH /todos/1 => Update a todo with id of 1
-- DELETE /todos/1 => Delete a todo with id of 1
