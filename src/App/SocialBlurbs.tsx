import './SocialBlurbs.css'
import GitHubIconWhite from '/logos/github-mark-white.svg'
import GitHubIcon from '/logos/github-mark.svg'
import LinkedInIconWhite from '/logos/InBug-White.png'
import LinkedInIcon from '/logos/InBug-Black.png'
import BskyIconWhite from '/logos/bluesky_media_kit_logo_transparent_3.svg'
import BskyIcon from '/logos/bluesky_media_kit_logo_transparent_4.svg'

function SocialBlurbs() {
    return (
        <>
            <h2>Reach out to me on my socials!</h2>
            <hr />
            <section className='social-blurb-container'>
                <a href='https://github.com/nemjit001/'>
                    <picture className='social-blurb'>
                        <source srcSet={GitHubIcon} media='(prefers-color-scheme: light)'/>
                        <source srcSet={GitHubIconWhite} media='(prefers-color-scheme: dark)'/>
                        <img src={GitHubIcon} alt='GitHub icon that links to my GitHub profile'/>
                    </picture>
                </a>
                <a href='https://linkedin.com/in/tijmen-verhoef/'>
                    <picture className='social-blurb'>
                        <source srcSet={LinkedInIcon} media='(prefers-color-scheme: light)'/>
                        <source srcSet={LinkedInIconWhite} media='(prefers-color-scheme: dark)'/>
                        <img src={LinkedInIcon} alt='LinkedIn icon that links to my LinkedIn profile'/>
                    </picture>
                </a>
                <a href='https://bsky.app/profile/nemjit001.bsky.social'>
                    <picture className='social-blurb'>
                        <source srcSet={BskyIcon} media='(prefers-color-scheme: light)'/>
                        <source srcSet={BskyIconWhite} media='(prefers-color-scheme: dark)'/>
                        <img src={BskyIcon} alt='BlueSky icon that links to my BlueSky profile'/>
                    </picture>
                </a>
            </section>
        </>
    );
}

export default SocialBlurbs;
