import React from "react";
import { compose, pipe } from "lodash/fp";
import Counter from "./app/feature/counter/Counter";

import AddPostForm from "./app/feature/posts/AddPostForm";
import PostList from "./app/feature/posts/PostList";

const App = () => {
  // const input = "    Subscribe     ";

  // const trim = (str) => str.trim();

  // const lowerCase = (str) => str.toLowerCase();

  // const wrapInDiv = (type) => (str) => `<${type}>${str}</${type}>`;

  // function wrapInDiv(type) {
  //   return function (str) {
  //     return `<${type}>${str}</${type}>`;
  //   };
  // }

  // const transform = pipe(trim, lowerCase, wrapInDiv("Div"));

  // console.log(transform(input));

  // const person = {
  //   name: "Aaljin",
  //   adderss: {
  //     city: "Attoor",
  //     country: "India",
  //   },
  // };

  // const update = {
  //   ...person,
  //   name: "Anto",
  //   adderss: {
  //     ...person.adderss,
  //     city: "marthandum",
  //   },
  // };

  // console.log(person);
  // console.log(update);

  return (
    <div>
      {/* <Counter /> */}
      <AddPostForm />
      <PostList />
    </div>
  );
};

export default App;
