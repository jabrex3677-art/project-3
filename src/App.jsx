import { useState } from 'react'

function App() {

  const [santri, setSantri] = useState([
    {
      id: 1,
      nama: 'Ahmad',
      juz: 5
    },
    {
      id: 2,
      nama: 'Fatih',
      juz: 8
    },
    {
      id: 3,
      nama: 'Zidan',
      juz: 10
    }
  ])

  const tambahJuz = (id) => {
    const dataBaru = santri.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          juz: item.juz + 1
        }
      }

      return item
    })

    setSantri(dataBaru)
  }

  const kurangJuz = (id) => {
    const dataBaru = santri.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          juz: item.juz - 1
        }
      }

      return item
    })

    setSantri(dataBaru)
  }

  return (
    <div style={{ padding: '20px' }}>

      <h1 style={{
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        Dashboard Santri
      </h1>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        flexWrap: 'wrap'
      }}>

        {santri.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '20px',
              width: '220px',
              textAlign: 'center',
              borderRadius: '20px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
            }}
          >
            <h2>{item.nama}</h2>

            <p style={{
              fontSize: '24px',
              fontWeight: 'bold'
            }}>
              {item.juz} Juz
            </p>

            <button
              onClick={() => tambahJuz(item.id)}
              style={{
                padding: '10px',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                marginRight: '10px'
              }}
            >
              +
            </button>

            <button
              onClick={() => kurangJuz(item.id)}
              style={{
                padding: '10px',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              -
            </button>

          </div>
        ))}

      </div>

    </div>
  )
}

export default App