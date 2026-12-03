public class ResourceAccount : MonoBehaviour {
public int resources=0;
void Start(){Events.On("resource.add","Add");}
public void Add(int amount){if(amount>0)resources+=amount;}
public bool Spend(int amount){if(amount<0||amount>resources)return false;resources-=amount;return true;}
}
