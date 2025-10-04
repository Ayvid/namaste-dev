  var heading = React.createElement("div",{id:"parent"},[
React.createElement("div",{id:"child1"},
React.createElement("h1",{id:"heading1"},"I am h1 heading"),
  React.createElement("h2",{id:"heading2"},"I am h2 heading"))
    ],
[
  React.createElement("div",{id:"child2"},
  React.createElement("h1",{id:"heading3"},"I am h1 heading"),
    React.createElement("h2",{id:"heading4"},"I am h2 heading"))]
);


   var dom = ReactDOM.createRoot(document.getElementById("root"));
   dom.render(heading);