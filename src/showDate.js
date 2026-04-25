import { format } from "date-fns";

const date = new Date();
const formattedDate = format(date,'eee, MMM dd yyy');
document.getElementById('date').innerText = `Todo ${formattedDate}`;
