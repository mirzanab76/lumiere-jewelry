export function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#fff4d6" />
      <directionalLight position={[-6, 2, -4]} intensity={0.8} color="#bcd2ff" />
      <spotLight position={[0, 6, 4]} angle={0.5} penumbra={1} intensity={1.2} color="#ffffff" />
      <pointLight position={[0, -3, 2]} intensity={0.4} color="#ffe6b0" />
    </>
  )
}
