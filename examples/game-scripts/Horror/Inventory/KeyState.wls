public class KeyState : MonoBehaviour {
public string requiredKey="key";
public bool hasKey=false;
void Start(){Events.On("key.collected","Collect");}
void Collect(string name){if(name==requiredKey)hasKey=true;}
}
