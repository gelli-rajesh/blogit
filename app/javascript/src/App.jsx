import React from "react";

import DashBoard from "components/Posts";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";

const App = () => (
  <Router>
    <Switch>
      <Route exact path="/" render={() => <div>Home</div>} />
      <Route exact path="/about" render={() => <div>About</div>} />
      <Route exact component={DashBoard} path="/dashboard" />
      <Route path="*" render={() => <div>About</div>} />
    </Switch>
  </Router>
);

export default App;
