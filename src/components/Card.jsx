import styles from './Card.module.css'

function Card({ title, value }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  )
}

export default Card
