function Title() {
  return (
    <div>
      <h1>Hedy Lamarr's Todos</h1>
      <img
        src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        class="photo"
      />
      <ul>...</ul>
    </div>
  );
}

export { Title };
// this is the named export of Title component, we can import it in any other file using the same name.

export default Title;
//  and this is the default export of Title component, we can import it in any other file using any name.
