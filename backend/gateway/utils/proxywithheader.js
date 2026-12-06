import proxy from "express-http-proxy"
export const proxyWithHeader=(serviceUrl)=>{
    return proxy(serviceUrl,{
        proxyReqOptDecorator:(proxyReqOpts,srcReq)=>{
            if(srcReq.user?.userID){
                proxyReqOpts.headers = proxyReqOpts.headers || {}
                proxyReqOpts.headers["x-user-id"] = String(srcReq.user.userID)
            }
            return proxyReqOpts
            
        }
    })
}