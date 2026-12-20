import{R as t}from"./iframe-DRcUkncd.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-BvPih46Z.js";import{R as h}from"./zIndexSlice-BShzCBqg.js";import{L as A}from"./LineChart-BVYgzgbg.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DE4S6CD_.js";import{X as f}from"./XAxis-CJdYvcfm.js";import{L as E}from"./Legend-CpOCFwr1.js";import{L as i}from"./Line-Q0oPE2Jo.js";import{T as v}from"./Tooltip-5ZCK4tUz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./Label-BOzhwo0D.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./axisSelectors-CmBQXCS7.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BDoQmuoe.js";import"./tags-1ets24TJ.js";import"./Layer-ot8ZOjgD.js";import"./types-CZOyIKkP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-BvHbQZxx.js";import"./index-Cr20FFfD.js";import"./RechartsWrapper-CR-RxEpf.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./Symbols-BYsGHQEm.js";import"./symbol-B6RD6gZw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-CqX6NW8T.js";import"./dataEntryStyles-nod0SvAu.js";import"./Curve-q8n8wZf1.js";import"./step-CSCVNzyc.js";import"./useAnimationId-CPyciU8w.js";import"./ActivePoints-CTFuvJmj.js";import"./Dot-DR_rUYuN.js";import"./activeStyles-DsTcyyUA.js";import"./ErrorBarContext-70DxuyTY.js";import"./SetGraphicalItem-jbQErgHD.js";import"./ActiveShapeUtils-DkdKOV4f.js";import"./useEffectiveDataKey-sgghV0gd.js";import"./Cross-CW0LkCc4.js";import"./Rectangle-D1DNkS7b.js";import"./util-Dxo8gN5i.js";import"./Sector-C0W0MeBM.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Wt as __namedExportsOrder,St as default};
