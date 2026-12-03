public class LightSwitch : MonoBehaviour {
private Light lamp;
void Awake(){lamp=GetComponent<Light>();}
void Start(){Events.On("light.toggle","Toggle");Events.On("battery.empty","Off");}
void Toggle(){if(lamp!=null)lamp.enabled=!lamp.enabled;}
void Off(){if(lamp!=null)lamp.enabled=false;}
}
