import React from 'react'

const Skill = () => {
  return (
      <div className="skillComp">
            <div className="skillCard">
              <div className="cardTitle">Frontend</div>
              <div className="skillTechnology">
                <div className="skillTechName">React</div>
                <div className="skillTechName">JavaScript</div>
                <div className="skillTechName">HTML</div>
                <div className="skillTechName">CSS</div>
              </div>
            </div>

            <div className="skillCard">
              <div className="cardTitle">Backend</div>
              <div className="skillTechnology">
                <div className="skillTechName">Node.js</div>
                <div className="skillTechName">Express.js</div>
                <div className="skillTechName">PHP</div>
              </div>
            </div>

            <div className="skillCard">
              <div className="cardTitle">Database</div>
              <div className="skillTechnology">
                <div className="skillTechName">SQL</div>
                <div className="skillTechName">Mongo DB</div>
                <div className="skillTechName">PostgreSQL</div>
              </div>
            </div>
          </div>
  )
}

export default Skill