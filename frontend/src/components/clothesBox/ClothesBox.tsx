import "./clothesBox.css"
const clothesBox = () => {
    return(
        <div className="item-box">
            <div className="item-picture">
                <span className="like-label">♡ Like</span>
            </div>
            <div className="white-space"></div>
            <div className="description-box">
                <div className="left-allign-description">
                    {/*<div className="title">{title}</div>
                    <div className="subtitle">{brand + '\nID: ' + id}</div>*/}
                </div>
                <div className="right-allign-description">
                    {/*<div className={`status-indicator ${status}`}></div>
                    <div className="category">{category}</div>*/}
                </div>
            </div>
        </div>

    );
};
export default clothesBox();