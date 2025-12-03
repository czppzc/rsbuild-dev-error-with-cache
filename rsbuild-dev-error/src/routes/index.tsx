const routes: any[] = [
  {
    path: '/rsbuile-dev/test-one',
    load: () => import(/* webpackChunkName: 'dynamic-test-one' */ './test-one')
  },
  {
    path: '/rsbuile-dev/test-two',
    load: () => import(/* webpackChunkName: 'dynamic-test-two' */ './test-two')
  }
]

export default routes
