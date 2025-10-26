type Callback = (status: string) => void;

function sendDoneStatus(callback: Callback) {
  callback("done");
}
