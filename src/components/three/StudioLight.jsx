import {Lightformer, Environment} from "@react-three/drei";


const StudioLight = () => {
  return (
    <group name="lights">
        <Environment resolution={256}>
            <group>
                <Lightformer
                    form="rect"
                    intensity={10}
                    position={[-10, 5, -5]}
                    scale={[10,10,1]}
                    rotation-y={Math.PI /2}
                />

                <Lightformer
                    form="rect"
                    intensity={10}
                    position={[10, 0, 1]}
                    scale={[10,10,1]}
                    rotation-y={Math.PI /2}
                />

            </group>
        </Environment>  
        <spotLight
            intensity={Math.PI * 0.2}
            angel={0.15}
            decay={0.5}
            position={[-2, 10, 5]}
        />
        <spotLight
            intensity={Math.PI * 0.2}
            angel={0.15}
            decay={0.5}
            position={[0, -25, 10]}
        />
        <spotLight
            intensity={Math.PI * 1}
            angel={0.15}
            decay={0.1}
            position={[0, 15, 5]}
        />
    </group>
  )
}

export default StudioLight