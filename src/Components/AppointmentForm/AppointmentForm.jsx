import "./appointment-form.css";
import Row from "../Form/Row/Row";
import InputIcon from "../Form/InputIcon/InputIcon";
import { faUser, faEnvelope, faCalendar } from '@fortawesome/free-solid-svg-icons';
import SubmitButton from "../Form/Submitbutton/Submitbutton";
import useFetch from "../../Hooks/useFetch";
import { useEffect, useState } from "react/cjs/react.development";
import useFetchPost from "../../Hooks/useFetchPost";

function AppointmentForm(props){

    let [dentists, setDentists] = useFetch();
    let [appointment, setAppointment] = useFetchPost();
    let [fetching, setFetching] = useState(false);

    useEffect(() => {
        setDentists(sessionStorage.getItem("linkAPI") + "/dentist/list")
    }, [])

    useEffect(() => {}, [dentists])
    useEffect(() => {}, [fetching])

    let collectData = (e) => {
        e.preventDefault();
        let formElements = e.target.elements
        let appointmentData = {
            name: formElements.name.value,
            email: formElements.email.value,
            appointmentDate: formElements.date.value,
            dentist: dentists.find((d) => d.id === parseInt(formElements.available_dentists.value))
        }
        setFetching(true);
        setAppointment({linkAPI: sessionStorage.getItem("linkAPI") + "/appointment/new", data: appointmentData});
        setTimeout(() => { setFetching(false) }, 1500)
    }

    return(
        <div className="container-form-appointment">
            <form className="form-appointment" onSubmit={collectData}>
                <h2>Schedule an Appointment</h2>
                <Row>
                    <InputIcon type="text" placeholder="Name" id="name" icon={faUser}/>
                </Row>
                <Row>
                    <InputIcon type="email" placeholder="Email" id="email" icon={faEnvelope}/>
                </Row>
                <Row>
                    <InputIcon type="datetime-local" placeholder="Date" id="date" icon={faCalendar}/>
                </Row>
                <Row>
                    <select name="available_dentists" defaultValue="" id="available_dentists">
                        <option value="" hidden disabled>Dentist</option>
                        {dentists?.map((d) => <option value={d.id} key={d.id}>{`${d.name} ${d.lastName}`}</option>)}
                    </select>
                </Row>
                {fetching
                    ? <SubmitButton value="Schedule" class="form-appointment-submit-disable" id="submit-form" fetch={true}/>
                    : <SubmitButton value="Schedule" class="form-appointment-submit"/>}
            </form>
        </div>
    );
}

export default AppointmentForm;
