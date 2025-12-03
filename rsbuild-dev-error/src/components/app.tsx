//@ts-nocheck
import React from 'react'
import Loadable from 'react-loadable'
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom'

import routes from 'routes/index'
const Loading = () => <div />
const App = () => {
  return (
    <Router>
      <Switch>
        {routes.map((route) => {
          return (
            <Route
              exact
              key={route.path}
              path={route.path}
              component={Loadable({
                loader: route.load,
                loading: Loading,
                render({ default: Loaded }: any, props: any) {
                  return <Loaded {...props} />
                }
              })}
            />
          )
        })}
      </Switch>
    </Router>
  )
}

export default App
