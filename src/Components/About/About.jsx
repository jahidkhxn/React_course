import Button from '../Button/Button'
import './About.css'

function About() {
    return(
        <section className="about-section">
            <div className="about-container">

                {/* Left Side Content */}
                <div className="about-content">

                    <h2 data-aos='fade-up' data-aos-delay='100'>
                        Challenge Your Mind, Expand Your Knowledge
                    </h2>

                    <p className="about-description" data-aos='fade-up' data-aos-delay='200'>
                        Discover a smarter and more exciting way to learn.
                        Test your knowledge, explore new topics, and turn
                        every challenge into an opportunity to grow.
                    </p>

                    <ul className="about-list" data-aos='fade-up' data-aos-delay='300'>
                        <li>
                            <span className="check-icon">✓</span>
                            Explore interactive quizzes across a variety
                            of topics.
                        </li>

                        <li>
                            <span className="check-icon">✓</span>
                            Sharpen your skills and boost your confidence.
                        </li>

                        <li>
                            <span className="check-icon">✓</span>
                            Track your progress, challenge yourself,
                            and make learning a fun and rewarding experience.
                        </li>
                    </ul>
                    <div data-aos='fade-up' data-aos-delay='400'>
                    <Button 
                        text="Read More"
                        className='read-more'
                        arrow={true}
                    /> </div>
                </div>

                {/* Right side Image */}
                <div className="about-image" data-aos='fade-up' data-aos-delay='200'>
                    <img src="about.jpg" alt="Student Learning" />
                </div>
            </div>
        </section>
    )
}

export default About