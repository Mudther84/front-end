import { useState, useEffect } from "react";
import HomeUserNav from "../HomeUserNav/HomeUserNav";
import { faUsers, faNotesMedical, faClipboardList } from '@fortawesome/free-solid-svg-icons';
import List from "../List/List";
import UserAccount from "../UserAccount/UserAccount";
import SignupOdontologoForm from "../SignupForm/SignupOdontologoForm";
import SignupPacienteForm from "../SignupForm/SignupPacienteForm";
import useFetch from "../../Hooks/useFetch";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

function HomeAdmin(props){

    // Navigation options for admin
    let [homeNav] = useState({
        patients: {text:"Patients", icon:faUsers},
        employees: {text:"Employees", icon:faNotesMedical},
        appointments: {text:"Appointments", icon:faClipboardList}
    });

    // Table headers
    let [patientsHeaders] = useState(["ID", "PATIENT", "DOCUMENT TYPE", "NUMBER", "ADDRESS"]);
    let [employeesHeaders] = useState(["ID", "EMPLOYEE", "LICENSE", "GRADE", "DEGREE"]);
    let [appointmentsHeaders] = useState(["ID", "PATIENT", "DENTIST", "DATE"]);

    // API endpoints
    let [linkAPIPatients] = useState("/paciente/list");
    let [linkAPIDentists] = useState("/odontologo/list");
    let [linkAPIAppointments] = useState("/turno/list");

    // State for selected navigation and user
    let [navSelected, setNavSelected] = useState("Patients");
    let [userScreen, setUserScreen] = useState(null);
    let [userSelected, setUserSelected, setUserSelectedValue] = useFetch();

    // Fetch selected user data when a row is clicked
    useEffect(()=>{
        let userId = userScreen?.target.getAttribute("data-id");
        if(userScreen!==null && userId !== null){
            let userUrl = navSelected === "Patients"? "/paciente/" : "/odontologo/";
            setUserSelected(sessionStorage.getItem("linkAPI")+userUrl+userId)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userScreen])

    // Reset user selection when navigation changes
    useEffect(()=>{
        setUserSelectedValue(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[navSelected])
    useEffect(()=>{},[userSelected])

    // Render component based on selected nav option
    let renderComponent = (component) => {
        switch(component){
            case "Patients":
                return <List title={navSelected} headers={patientsHeaders} linkAPI={linkAPIPatients} onClickRow={(e)=>setUserScreen(e)} onClickAdd={(e)=>setNavSelected(e.target.textContent)} />
            case "Employees":
                return <List title={navSelected} headers={employeesHeaders} linkAPI={linkAPIDentists} onClickRow={(e)=>setUserScreen(e)} onClickAdd={(e)=>setNavSelected(e.target.textContent)} />
            case "Appointments":
                return <List title={navSelected} headers={appointmentsHeaders} linkAPI={linkAPIAppointments} onClickRow={(e)=>setUserScreen(e)} onClickAdd={(e)=>setNavSelected(e.target.textContent)} />
            case "New Employee":
                return <SignupOdontologoForm />
            case "New Patient":
                return <SignupPacienteForm />
            case "New Appointment":
                return <AppointmentForm />
            default:
                return <List title={navSelected} headers={patientsHeaders} linkAPI={linkAPIPatients} onClickRow={(e)=>setUserScreen(e)} onClickAdd={(e)=>setNavSelected(e.target.textContent)} />
        }
    }

    return(
        <>
            <HomeUserNav options={homeNav} onClickNav={(e)=>setNavSelected(e.target.textContent)}/>
            {userSelected? 
                <UserAccount userData={userSelected? userSelected[0] : ""} />
                :
                renderComponent(navSelected)
            }
        </>
    );    
}

export default HomeAdmin;
