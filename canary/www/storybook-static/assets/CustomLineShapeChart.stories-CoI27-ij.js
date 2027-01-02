import{R as t}from"./iframe-I8fkpKbX.js";import{R as D,m as p}from"./zIndexSlice-C-u94gFA.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-Bdexmh40.js";import{C as M}from"./CartesianGrid-Cv2zx2uk.js";import{X as $}from"./XAxis-C6NimgqD.js";import{Y as I}from"./YAxis-CwQTXpeQ.js";import{L as O}from"./Legend-BpAX4txq.js";import{T as W}from"./Tooltip-Bzd-VzoP.js";import{L as f}from"./Line-CtWbfPYn.js";import{C as X}from"./Curve-CZaC2HXz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./RechartsWrapper-BqWECgna.js";import"./axisSelectors-3h8zR9uM.js";import"./viewport-DChY-Rls.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./getTicks-CIQjGywX.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./Layer-DxBBfB8o.js";import"./Label-DUYWj7zP.js";import"./types-Cwxdyzja.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Ck3EJVz-.js";import"./symbol-B7Fxw8r7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-l3Ct9kSz.js";import"./Cross-DrpVf9Jt.js";import"./Rectangle-vbTNFSJH.js";import"./util-Dxo8gN5i.js";import"./Sector-Cl5Vl3we.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Bjvn2D2p.js";import"./ActivePoints-XtVy_shv.js";import"./Dot-C_Ffnrp_.js";import"./activeStyles-D2q3LgWD.js";import"./ErrorBarContext-BLjNS19o.js";import"./SetGraphicalItem-9imTIyJ8.js";import"./useIsDotOffScreen-CH2nWIZA.js";import"./ActiveShapeUtils-byrnuJYG.js";import"./useEffectiveDataKey-CwPOkJ1p.js";import"./step-Tq5iFdjP.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=l=>{const{tick:i,tickInterval:h=30,...c}=l,{points:m}=c,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],e=m[a];if(r!=null&&e!=null&&p(r.x)&&p(r.y)&&p(e.x)&&p(e.y)){let o=Math.abs(r.x-e.x);const g=(e.x-r.x)/o,u=(e.y-r.y)/o,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(o/h-1)),R=o/P;let n=h/2,{x:y,y:C}=r;for(;o-n>0;)o-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},i)),n=R}}return t.createElement("g",{style:{color:c.stroke}},t.createElement(X,{...c}),d)},s={render:l=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...l},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:i=>t.createElement(k,{...i,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:i=>t.createElement(k,{...i,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height="100%">
        <LineChart {...args}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Tooltip cursor={{
          stroke: 'gold',
          strokeWidth: 2
        }} defaultIndex={3} />
          <Line type="linear" dataKey="pv" stroke="#8884d8" activeDot={{
          r: 8
        }} shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<circle r={5} fill="currentColor" />} />} />
          <Line type="linear" dataKey="uv" stroke="#82ca9d" shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<rect x={-5} y={-5} width={10} height={10} fill="currentColor" />} />} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    width: 500,
    height: 300,
    data: pageData,
    margin: {
      top: 5,
      right: 30,
      left: 20,
      bottom: 5
    }
  }
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Jt as __namedExportsOrder,Ht as default};
