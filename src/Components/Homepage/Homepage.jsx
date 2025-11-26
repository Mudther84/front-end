import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { isMobile } from "react-device-detect";
import Header from "../Header/Header";
import Ad from "../Ad/Ad";
import { createPacientes, createOdontologos } from "../../Utilities/createUsuarios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight, faPhone } from '@fortawesome/free-solid-svg-icons';
import backgroundImageDesktop from "../img/Smile-Image-2.jpg";
import backgroundImageMobile from "../img/Smile-Image-4.jpg";
import "./homepage.css"

function Homepage(){

    // Navigation links
    let [nav] = useState({
        schedule: {link: "/schedule", text: "Schedule"},
        login: {link: "/login", text: "Login"},
        signup: {link: "/signup", text: "Sign Up"}
    });

    // Advertisement cards
    let [ads] = useState({
        one: {text:"General Orthodontics", price: "From $20 / Month", link:""},
        two: {text:"Smile Design", price:"From $32 / Month", link:""},
        three: {text:"Dental Implants", price:"From $50 / Month", link:""}
    });

    useEffect(() => {
        // Set background image based on device type
        let backgroundImage = isMobile ? backgroundImageMobile : backgroundImageDesktop;
        document.body.style.backgroundImage = `url(${backgroundImage})`;

        // Set API base URL in session storage
        // sessionStorage.setItem("linkAPI", prompt("Enter the base API URL\nExample: http://localhost:8080\n*Without trailing /"));
        sessionStorage.setItem("linkAPI", "http://localhost:8080");

        // Initialize default patients and dentists
        createPacientes();
        createOdontologos();

        // Cleanup: remove background image on unmount
        return () => {
            document.body.style.backgroundImage = "none";
        }
        
    }, [])

    return(
        <>
            <Header dataNav={nav} id="headerIndex" className="white-header"/>
            <main className="main-homepage">
                <div className="ads-homepage">
                    <FontAwesomeIcon icon={faAngleLeft} className="i"/>
                    {Object.values(ads).map((ad, index) => 
                        <Ad text={ad.text} price={ad.price} link={ad.link} key={index} className={`ad-${index}`}></Ad>)
                    }
                    <FontAwesomeIcon icon={faAngleRight} className="i"/>
                </div>
                <div className="text-homepage">
                    <h2>Smile</h2>
                    <p>Take advantage of our treatments with the best specialists at the best price.</p>
                </div>
                <Link to="" className="contactus-homepage">
                    <FontAwesomeIcon icon={faPhone} className="i" />
                </Link>
            </main>
        </>
    );
}

export default Homepage;
