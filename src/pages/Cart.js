import React from "react";
import User from "../components/class-based-comp/User";

class Cart extends React.Component {
  constructor(props) {
    super(props);
    console.log("Parent Constructor Called");
  }
  componentDidMount() {
    console.log("Parent Component Did Mount Called");
  }
  render() {
    console.log("Parent Render Called");
    return (
      <section className="main py-15">
        <div className="container max-w-6xl mx-auto">
          <div className="content">
            <h1 className="text-3xl mb-3">Cart</h1>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since 1966, when designers at Letraset and James Mosley, the
              librarian at St Bride Printing Library in London, took a 1914
              Cicero translation and scrambled it to make dummy text for
              Letraset's Body Type sheets. It has survived not only many
              decades, but also the leap into electronic typesetting, remaining
              essentially unchanged. It was popularised thanks to these sheets
              and more recently with desktop publishing software like Aldus
              PageMaker and Microsoft Word including versions of Lorem Ipsum.
            </p>
            <User userName="Ankush Singh" />
          </div>
        </div>
      </section>
    );
  }
}
export default Cart;
