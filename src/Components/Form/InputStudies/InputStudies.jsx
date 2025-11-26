import Column from "../Column/Column";
import InputIcon from "../InputIcon/InputIcon";
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';

function InputStudies(props){
    return (
        <>            
            <Column className={`col-half ${props.classSelect}`}>
                <select name="study_type" defaultValue="">
                    <option value="" hidden disabled>Degree</option>
                    <option value="1">Technical</option>
                    <option value="2">Bachelor</option>
                    <option value="3">Specialized</option>
                    <option value="4">Master</option>
                    <option value="5">Doctorate</option>
                </select>
            </Column>
            <Column className="col-half">
                <InputIcon type="text" placeholder="Degree Obtained" id="degree_obtained" icon={faGraduationCap}/>
            </Column>
        </>
    );
}

export default InputStudies;
