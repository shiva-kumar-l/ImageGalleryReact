import { Fragment } from "react";
import ImageGallery from "./components/ImageGallery";
import "./App.css";

function App() {
  return (
    <Fragment>
      <main className="app">
        <ImageGallery />
      </main>
    </Fragment>
  );
}

export default App;