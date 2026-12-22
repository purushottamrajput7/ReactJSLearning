import { useRouteError } from "react-router";

const Error = () => {
  const err = useRouteError();
  console.log(err);

  return (
    <section className="main py-15">
      <div className="container max-w-6xl mx-auto">
        <div className="error">
          <h1 className="text-3xl mb-3">
            Oops!!! {err.status} - {err.statusText}
          </h1>
          <p>{err.data}</p>
        </div>
      </div>
    </section>
  );
};
export default Error;
