public class DoorSwitch : MonoBehaviour {
public GameObject door;
public bool opened=false;
void Start(){Events.On("door.toggle","Toggle");}
void Toggle(){if(door==null)return;opened=!opened;door.SetActive(!opened);}
}
