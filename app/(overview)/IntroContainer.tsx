import Image from 'next/image'
import {
  headerOuter,
  header,
  headerImage,
  headerText,
  headerMobile,
  contentMobile,
  mobileImage,
  mobileText,
  introHeading,
  introOutro,
} from './styles.css'

const introText = () => (
  <>
    <span className={introHeading}>Nuestra historia</span>
    En nuestra casa siempre hemos disfrutado de la buena comida y muchos amigos
    han compartido con nosotros grandes momentos alrededor de la mesa.
    <br />
    A menudo hemos hablado de recopilar nuestras recetas más comunes, y ahora,
    con la familia repartida en distintas direcciones, creamos esta página para
    tener un recetario compartido.
    <br />
    <br />
    Aquí encontrarás desde platos muy básicos hasta otros más elaborados, según
    lo que apetezca.
    <br />
    Aunque hay miles de libros y páginas web con recetas excelentes, éstas son
    las nuestras, las que nos mantienen saludables y nos llenan de alegría cada
    vez que nos sentamos a comer.
    <br />
    <br />
    <span className={introOutro}>¡A disfrutar!</span>
  </>
)

const IntroContainer = () => {
  return (
    <div id="nuestra-historia">
      {/* DESKTOP DESIGN */}
      <div className={headerOuter}>
        <div className={header}>
          <div className={headerImage}>
            <Image
              src="/images/kitchen-desktop.png"
              alt="kitchen"
              fill
              sizes="(max-width: 887px) 0px, 58vw"
              style={{ objectFit: 'cover' }}
              quality={100}
            />
          </div>
          <div className={headerText}>{introText()}</div>
        </div>
      </div>
      {/* MOBILE DESIGN */}
      <div className={headerMobile}>
        <div className={contentMobile}>
          <span className={mobileImage}>
            <Image
              src="/images/kitchen-mobile.png"
              alt="kitchen"
              height={226}
              width={226}
              quality={100}
            />
          </span>
          <div className={mobileText}>{introText()}</div>
        </div>
      </div>
    </div>
  )
}

export { IntroContainer }
