public class Coin : MonoBehaviour {
public int points=1;
private bool collected=false;
void OnTriggerEnter2D(Collider2D other){if(collected)return;
if(other.gameObject.CompareTag("Player")){collected=true;
Debug.Log(points);
gameObject.SetActive(false);}}
}
