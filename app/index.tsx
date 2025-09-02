import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import { Button, Text, View } from "react-native";
export default function Index() {
  const [permission,requestPermission]=useCameraPermissions()
  const [facing,setFacing]=useState<CameraType|null>("front")
  const cameraRef=useRef<CameraView|null>(null)



if (!permission){
  return(
    <View>
      <Text>Permission is still loading ...</Text>
    </View>
  )
}

if (!permission.granted){
  return(
    <View>
      <Text>we need your permission </Text>
      <Button title="Get Permission" onPress={requestPermission}/>
    </View>
    
  )
}
  const handleFlip=()=>{

    setFacing(current => (current === 'back' ? 'front' : 'back'));
  console.log(facing)
  }

  const handleTakePicture=async()=>{
    if(cameraRef.current){
  const photo= await cameraRef.current.takePictureAsync()
  //to send a file 

  const formData=new FormData()
  formData.append(
  "file",{uri:photo.uri,name:"photo_1",type:"image/jpg"}as unknown as Blob
  )

    }
//make you backend  

  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CameraView className="flex-1 " ref={cameraRef} facing={facing}>
        <Button onPress={handleFlip} title="Flip"/>
        <Button onPress={handleTakePicture} title="shot"/>
      </CameraView>

    </View>
  );
}
