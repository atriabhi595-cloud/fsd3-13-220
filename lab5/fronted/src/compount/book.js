function Book(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <h2>{props.price}</h2>
      <h2>{props.rating}</h2>
      <img src={props.image} />
    </div>
  );
}
export default Book;