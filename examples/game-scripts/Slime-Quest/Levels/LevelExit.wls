public class LevelExit : MonoBehaviour {
public string nextScene="";
void OnTriggerEnter2D(Collider2D other){if(other.gameObject.CompareTag("Player") && nextScene!="")Scene.Load(nextScene);}
}
