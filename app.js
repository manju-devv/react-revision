const heading = React.createElement(
    "h1",
    { id: "heading", class: "header" },
    "Hello World!",
);

const parent = React.createElement(
    "div",
    { id: "parent" },
    React.createElement("div", { id: "child" }, [
        React.createElement("h1", { key: "h1" }, "I am h1 tag"),
        React.createElement("h2", { key: "h2" }, "I am h2 tag"),
    ]),
);

console.log(parent);

function App() {
    const [count, setCount] = React.useState(0);
    const increment = () => {
        setCount((prev) => prev + 1);
    };
    return React.createElement(
        "div",
        {},
        React.createElement("h1", null, count),
        React.createElement("button", { onClick: increment }, "Click me"),
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
// root.render(parent);
