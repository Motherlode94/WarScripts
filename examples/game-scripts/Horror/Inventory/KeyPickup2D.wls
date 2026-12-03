public class KeyPickup2D : MonoBehaviour {
public string keyName="key";
private bool taken=false;
void OnTriggerEnter2D(Collider2D other){if(!taken&&other.gameObject.CompareTag("Player")){taken=true;Events.Emit("key.collected",keyName);gameObject.SetActive(false);}}
}
