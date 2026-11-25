import axios from "axios";
import { ADDBOOKINGRES, BASEURL, DELETEBOOKINGRES, READALLBOOKINGRES, UPDATEBOOKINGRES } from "../../endPoints";

export function addBookingRes(data){
    return axios.post(BASEURL+ADDBOOKINGRES,data);
}
export function readAllBookingRes(){
    return axios.get(BASEURL+READALLBOOKINGRES);
}
export function updateBookingRes(data){
    return axios.post(BASEURL+UPDATEBOOKINGRES,data);
}
export function deleteBookingRes(_id){
    return axios.post(BASEURL+DELETEBOOKINGRES,{_id:_id});
}