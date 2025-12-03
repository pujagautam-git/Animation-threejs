 import {OrbitControls} from '@react-three/drei'
//  import { Office } from './Office'
 export default function Experience()
 {
    return <>
    <OrbitControls />
    {/* <Office /> */}
    <mesh>
        <boxGeometry />
        <meshStandardMaterial />
    </mesh>
    </>
 }
