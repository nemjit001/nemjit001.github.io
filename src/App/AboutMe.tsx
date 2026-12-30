import './AboutMe.css'
import ProfilePic from '/profile_pic.jpg'
import ResumeFile from '/Resume Tijmen Verhoef.pdf'

function AboutMe() {
    return (
        <>
            <h2>About Me</h2>
            <hr />
            <div className='about-me'>
                <img className='headshot-image' src={ProfilePic} alt='Profile picture showing me standing in front of a window' />
                <section>
                    <h3>Who am I?</h3>
                    <p>
                        My name is Tijmen Verhoef, and I am a Game Engine / Graphics programmer.
                        I implement rendering pipelines, write custom shader code, and do performance optimization for video games and real-time graphics applications.
                    </p>
                    <p>
                        I also write blog posts on graphics programming and game development over at <a href='https://blog.tverhoef.com'>blog.tverhoef.com</a>!
                    </p>
                    <h3>Education</h3>
                    <p>
                        I hold a <span className="education">MSc. Game and Media Technology (Computer Science)</span> from Utrecht University,
                        and a <span className="education">BSc. Computer Science</span> from the Vrije Universiteit Amsterdam.
                    </p>
                    <a href={ResumeFile} download={true}>Download my CV</a>
                </section>
            </div>
        </>
    );
}

export default AboutMe;
