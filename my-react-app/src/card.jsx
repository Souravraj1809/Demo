import profilepic from "./assets/linkdin_dp1.jpeg"
function Card() {
    return(
        <div className="card">
           <img className="card-image" src={profilepic} alt="profile picture" width="100" height="100"/>
            <h2 className="card-title">Sourav</h2>
            <p>I love web development</p>
        </div>
    );

}
export default Card
