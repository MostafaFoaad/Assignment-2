var findKthPositive = function(arr,k) {
    var counter=0;
  var length=arr.length;
  var lastNumber=arr[length-1];
  var sortedarray=[];
  var missednumbersarray=[];
  var lastarray=[];
  for(var i=1;i<=lastNumber-1;i++){
    sortedarray.unshift(lastNumber-i);
  }
  for(var i=1;i<=k;i++){
    lastarray.push(i+lastNumber)
  }
  
  sortedarray.push(lastNumber) 
  for(var i=0;i<sortedarray.length;i++){
   if(!arr.includes(sortedarray[i])){
    counter++;
    missednumbersarray.push(sortedarray[i]);
   } 
  }
   if(counter===0)
    return k+arr[length-1]
else{
    if(!missednumbersarray[k-1])
        missednumbersarray=[...missednumbersarray,...lastarray].sort((a,b)=>a-b)    
        
    
    
        return missednumbersarray[k-1]
} 
};

//console.log(findKthPositive([2,3,4,7,11],5));