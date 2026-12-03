public class Battery : MonoBehaviour {
public float capacity=60;
public float charge=60;
public bool enabledLight=false;
void Start(){charge=capacity;Events.On("light.toggle","Toggle");}
void Toggle(){if(charge>0)enabledLight=!enabledLight;}
void Update(){if(!enabledLight)return;charge=Mathf.Max(0,charge-Time.deltaTime);if(charge==0){enabledLight=false;Events.Emit("battery.empty");}}
}
