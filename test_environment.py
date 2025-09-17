import pandas as pd
import numpy as np
import scapy.all as scapy
from sklearn.ensemble import RandomForestClassifier

print("all core libraries imported successfully")
print('Pandas version', pd.__version__)
print('Pandas version', np.__version__)

#Test a simple ML model creation
model = RandomForestClassifier(n_estimators=10)
print('Random Forest model created successfully')

#Test a simple scapy command(this will list your network interface)
print("\nNetwork interfaces")
print(scapy.get_if_list())