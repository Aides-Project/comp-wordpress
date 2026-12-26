# Choosing the WordPress connection

**WordPress.com sign-in is unavailable.** Aides has no approved confidential exchange for this connection. If WordPress.com hosts your site, including a site with your own domain, leave the connection unset and use the site dashboard. An administrator can confirm who hosts a custom domain. Aides blocks wordpress.com and its subdomains in the self-hosted form. A custom address alone cannot establish the hosting provider.

For a **self-hosted** installation, use the HTTPS site address including any installation subdirectory, your WordPress login name and a new [application password](https://developer.wordpress.org/advanced-administration/security/application-passwords/) generated for this workspace. Leave off the REST path. Never enter your sign-in password, a WordPress.com credential or a browser token. If a credential was entered for the wrong site, remove the Aides connection and revoke the application password at its issuing site. [WordPress.com application access](https://wordpress.com/support/third-party-applications/) can be reviewed under Security → Connected applications.

## Before enabling a hosted connection

1. Aides maintainers must review a separate confidential service for each environment. The [WordPress.com REST authorization code flow](https://developer.wordpress.com/docs/api/oauth2/) requires a client secret and does not support PKCE. A reviewed server must own the exact registered HTTPS callback and exchange. Never distribute a shared secret in an app or component. The [MCP server](https://wordpress.com/support/mcp/mcp-server/) has separate permissions and cannot substitute for this registration.
2. Bind each short-lived, single-use sign-in to the initiating device, workspace, installation, connection generation and selected numeric site ID. Verify the client, account, site and granted scopes before accepting the result. Limit API calls to the selected [site](https://developer.wordpress.com/docs/api/getting-started/). Require separate approval to publish. Keep credentials out of URLs exposed to clients, receipts and logs.
3. Verify the [API terms](https://developer.wordpress.com/docs/api/guidelines-for-responsible-use-of-automattics-apis/), privacy disclosures, data retention and permission to use the service's branding. Test isolated accounts and sites for denial, canceled and repeated callbacks, changed scopes, wrong site, expiration, disconnection and uncertain writes before enabling an approved build.

## 选择 WordPress 连接

**WordPress.com 登录尚未开放。** Aides 还没有获准用于该连接的保密授权码交换服务。若站点由 WordPress.com 托管，包括绑定自定义域名的站点，请暂不添加连接，直接使用站点后台。自托管表单会拒绝 wordpress.com 及其子域。自定义域名无法单独证明托管方，请向管理员核实。

**自托管站点**请填写 HTTPS 地址，保留安装子目录，省略 REST 路径。输入 WordPress 登录名和在站点个人资料中为该工作区新建的应用程序密码。不要填写登录密码、WordPress.com 凭据或浏览器令牌。若误填，请解除 Aides 连接，并在签发密码的站点撤销应用程序密码。WordPress.com 上已有的授权可在账户安全设置的「已连接的应用程序」中查看和断开。

### 开放托管站点前的检查

1. 维护者须逐环境审核独立交换服务。WordPress.com REST 授权码流程要求保密客户端且不支持 PKCE。须由受信任的服务端处理登记的 HTTPS 回调和授权码交换。应用和组件不得包含共享密钥，MCP 的授权不能替代这项登记。
2. 将短期一次性登录绑定至发起设备、工作区、安装、连接代次和选定站点的数字 ID。核对客户端、账户、站点及授权范围，只访问该站点，另行确认发布。客户端可见的网址、回执和日志不得含凭据。
3. 核查 API 条款、隐私说明、保留期限和品牌许可。获准版本开放前，使用隔离账户及站点实测拒绝、取消、重复回调、权限变化、站点不符、过期、撤权和写入结果未知。
