'use client'

import Image from 'next/image'
import Link from 'next/link'
import { TopLevelWrapper } from '../topLevelWrapper/TopLevelWrapper'
import { stylesTitle } from '../card/styles.css'
import {
  sectionsPanel,
  sectionsContainer,
  sectionItem,
  sectionIlustration,
  sectionTitle,
} from './styles.css'
import sections from '../../../public/data/sections.json'

const SectionsWrapper = () => {
  return (
    <TopLevelWrapper>
      <div className={sectionsPanel}>
        <div className={stylesTitle}>Ir al supermercado</div>
        <div className={sectionsContainer}>
          {sections.map((item) => (
            <Link href={item.path} key={item.path} className={sectionItem}>
              <span className={sectionIlustration}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="112px"
                  style={{ objectFit: 'contain' }}
                />
              </span>
              <span className={sectionTitle}>{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </TopLevelWrapper>
  )
}

export { SectionsWrapper }
