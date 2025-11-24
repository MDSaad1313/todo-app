function ListItem1() {
  let todo = "Buy Milk";
  let tododate = "24/11/2025";
  return (
    <div class="container">
      <div className="row my-row ">
        <div class="col-6">{todo}</div>
        <div class="col-4">{tododate}</div>
        <div class="col-2 text-center">
          <button type="button" class="btn btn-danger my-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ListItem1;
