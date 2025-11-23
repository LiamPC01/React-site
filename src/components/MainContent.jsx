function MainContent() {
    return (
        <div className="MainContent">
            <div className="hero">
                <div className="hero-image"></div>
                <div className="hero-text">
                    <h2 className="hero-header">Simple React Landing Page</h2>
                    <p className="hero-subtext">My first project built using React, JSX, and reusable components.</p>
                </div>
            </div>
            <div className="about-section">
                <div className="about-container">
                    <img className="me-image" src="src/assets/mecolour.png"></img>
                    <div className="about-text-container">
                        <h2 className="about-header">LIAM MITCHELL</h2>
                        <p className="about-subheader">JUNIOR WEB DEVELOPER</p>
                        <p className="about-text">Hi, my name is Liam.
                            I’m currently learning to develop web applications using React.
                            I’m exploring modern front-end tools, building small projects, and improving my skills</p>
                    </div>
                    <div className="social-container">
                        <img></img>
                    </div>

                </div>

            </div>
            <div className="footer">
                <div className="social-container">
                    <a href="https://github.com/LiamPC01" className="github-link">
                        <img className="social-img" src="src/assets/github-icon.png"></img>
                    </a>
                    <a href="https://www.linkedin.com/in/liam-j-mitchell/" className="linkedin-link">
                        <img className="social-img" src="src/assets/linkedin-icon.png"></img>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default MainContent