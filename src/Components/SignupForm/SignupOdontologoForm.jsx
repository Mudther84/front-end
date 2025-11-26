import "./signup-form.css";
import { useState, useEffect } from "react";
import { useHistory } from "react-router";
import Row from "../Form/Row/Row";
import InputIcon from "../Form/InputIcon/InputIcon";
import Submitbutton from "../Form/Submitbutton/Submitbutton";
import Column from "../Form/Column/Column";
import InputDate from "../Form/InputDate/InputDate";
import InputGender from "../Form/InputGender/InputGender";
import InputId from "../Form/InputId/InputId";
import InputStudies from "../Form/InputStudies/InputStudies";
import Achieved from "../Form/Achieved/Achieved";
import { faEnvelope, faKey, faUser, faSignature, faBookMedical } from '@fortawesome/free-solid-svg-icons';

function SignupDentistForm(props){
    let [linkAPI] = useState(sessionStorage.getItem("linkAPI")+"/signup/odontologo");
    let [wrongData, setWrongData] = useState(false);
    let [fetching, setFetching] = useState(false);
    let [connection, setConnection] = useState(true);
    let [signUpSuccess, setSignUpSuccess] = useState(false);
    const history = useHistory();

    useEffect(() => {}, [wrongData, fetching, connection, signUpSuccess])

    useEffect(() => {
        return() => {
            setWrongData(false);
            setFetching(false);
            setConnection(true);
            setSignUpSuccess(false);
        };
    }, [])

    let signUp = async (e) => {
        e.preventDefault();
        let status = 0;
        try{
            setFetching(true);
            const request = await fetch(linkAPI, {
                method: "POST",
                headers:{
                    "Content-type": "application/json",
                },
                body: JSON.stringify(collectData(e))
            });
            const response = await request;
            status = await response.status;
            if((status >= 400 && status < 500) && status !== 0){
                setWrongData(true);
                setFetching(false);
                return;
            }
            if(status === 0){
                setConnection(false);
                setFetching(false);
                return;
            }
            setSignUpSuccess(true)
            setTimeout(()=>{
                history.push("/login");
            }, 2500)
        }catch(err){
            console.log("API CONNECTION FAILED: " + err)
            console.log(collectData(e));
            setConnection(false);
            setFetching(false);
        }
    }

    let collectData = (e) => {
        return {
            nombre: e.target.elements.nombre.value,
            apellido: e.target.elements.apellido.value,
            usuario: {
                email: e.target.elements.email.value,
                password: e.target.elements.password.value,
            },
            fechaNacimiento: `${e.target.elements.dia.value}/${e.target.elements.mes.value}/${e.target.elements.anio.value}`,
            genero: e.target.elements.gender.value,
            tipoDocumento: e.target.elements.tipo_dni.value,
            numeroDocumento: e.target.elements.numero_dni.value,
            numeroMatricula: e.target.elements.numero_matricula.value,
            tipoTitulo: e.target.elements.tipo_estudio.value,
            titulo: e.target.elements.titulo_obtenido.value
        }
    }

    return(
        <>
            {signUpSuccess?
                <Achieved user="Dentist" />
                :
                <div className={`container-signupform ${wrongData? "wrong-inputs" : ""}`}>
                    <h2>Dentist Registration</h2>
                    <form action="" method="POST" id="form-signup-dentist" className="form-signup" onSubmit={signUp}>
                        <hr />
                        <Row class="container-inputs">  
                            {wrongData? <span>*Some inputs are invalid</span> : ""}
                            {connection? "" : <span>*No Connection</span>}
                        </Row>
                        <div className="form-flex">
                            <Column className="col1">
                                <h4>Personal Information</h4>
                                <Row class="container-inputs">
                                    <InputIcon type="text" placeholder="First Name" id="nombre" icon={faUser}/>
                                </Row>
                                <Row class="container-inputs">
                                    <InputIcon type="text" placeholder="Last Name" id="apellido" icon={faSignature}/>
                                </Row>
                                <Row class="container-inputs">
                                    <InputIcon type="email" placeholder="Email" id="email" icon={faEnvelope}/>
                                </Row>
                                <Row class="container-inputs">
                                    <InputIcon type="password" placeholder="Password" id="password" icon={faKey} />
                                </Row>
                                <Row>
                                    <Column className="col-half">
                                        <h4>Date of Birth</h4>
                                        <InputDate />
                                    </Column>
                                    <Column className="col-half">
                                        <h4>Gender</h4>
                                        <InputGender />
                                    </Column>
                                </Row>
                            </Column>
                            <div className="line-vertical"></div>
                            <Column className="col2">
                                <Row class="container-inputs">
                                    <h4>Identification Document</h4>
                                    <InputId />
                                </Row>
                                <Row>
                                    <h4>Professional License Number</h4>
                                    <InputIcon type="text" placeholder="Professional License Number" id="numero_matricula" icon={faBookMedical} />
                                </Row>
                                <Row>
                                    <h4>Studies</h4>
                                    <InputStudies />
                                </Row>
                            </Column>
                        </div>
                        <hr />
                        {fetching? 
                            <Submitbutton value="Sign Up" class="row-submit-disable" id="submit-form-signup" fetch={true}/>
                            : <Submitbutton value="Sign Up" id="submit-form-signup"/>}
                    </form>
                </div>
            }          
        </>
    );
}

export default SignupDentistForm;
