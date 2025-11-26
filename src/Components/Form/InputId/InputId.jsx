import Column from "../Column/Column";
import InputIcon from "../InputIcon/InputIcon";
import { faIdCard } from '@fortawesome/free-solid-svg-icons';

function InputId(props){
    return (                    
        <>            
            <Column className={`col-half ${props.classSelect}`}>
                <select name="id_type" defaultValue="">
                    <option value="" hidden disabled>Document Type</option>
                    <option value="1">Voter Card</option>
                    <option value="2">Foreigner ID</option>
                    <option value="3">Taxpayer Registry</option>
                    <option value="4">Passport</option>
                    <option value="5">Birth Certificate</option>
                </select>
            </Column>
            <Column className="col-half">
                <InputIcon type="text" placeholder="Identification Number" id="id_number" icon={faIdCard}/>
            </Column>
        </>
    );
}

export default InputId;
