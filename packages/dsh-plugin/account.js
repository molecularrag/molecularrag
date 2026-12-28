const label = (en, zh) => ({ en, zh })
const title = label('Connect your MolecularRAG account', '连接 MolecularRAG 账号')
const description = label(
  'Connect to search your PDF and EPUB library and cite pages and sections.',
  '连接后即可搜索自己的 PDF 和 EPUB 书库，并引用页码和章节。',
)

export const copy = {
  title: label('MolecularRAG account', 'MolecularRAG 账号'),
  connect: label('Connect MolecularRAG', '连接 MolecularRAG'),
  activation: { title, body: description },
  detail: {
    disconnected: description,
    waitingBrowser: label('Approve access in your browser and return here.', '请在浏览器中授权，然后返回此处。'),
    authorizing: label('Finishing authorization.', '正在完成授权。'),
    connecting: label('Connecting to MolecularRAG.', '正在连接 MolecularRAG。'),
    connected: label('Ask about a book in your library.', '现在可以就书库中的书籍提问了。'),
    rejected: label('Authorization expired or was rejected. Connect again.', '授权已过期或被拒绝，请重新连接。'),
    scope: label('Connect again to grant the required permissions.', '请重新连接并授予所需权限。'),
  },
  signOut: {
    title: label('Sign out of MolecularRAG?', '退出 MolecularRAG？'),
    body: label(
      'Harness will forget this connection. Connect again to use your library.',
      'Harness 将移除此连接。若要使用书库，请重新连接。',
    ),
  },
  notice: {
    connected: label('MolecularRAG connected', '已连接 MolecularRAG'),
    signedOut: label('Signed out of MolecularRAG', '已退出 MolecularRAG'),
  },
}
